"""First launch from a clean checkout. No personal settings, network or paid calls."""
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from time import monotonic, sleep
import unittest
from unittest.mock import patch

import httpx
from fastapi.testclient import TestClient

from mirofish_intel.api import create_app
from mirofish_intel.config import Settings
from mirofish_intel.models.base import ModelGateway
from mirofish_intel.pipeline.corpus import Corpus

ROOT = Path(__file__).resolve().parents[2]
API = '/api/v1'


def decision(request):
    """Deterministic answers exercise the real pipeline through its HTTP adapter."""
    answers = {}
    questions = json.loads(request.content)['questions']
    for key, question in questions.items():
        if question['type'] == 'choice':
            answers[key] = {'probabilities': {'new': 1}}
        else:
            answers[key] = {'noul': float('focus' in questions)}
    return httpx.Response(200, json={'answers': answers})


class DistributionTest(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.directory = Path(tmp.name)
        self.environment = patch.dict(os.environ, {'MI_CORPUS_DIR': str(ROOT / 'data/corpus')}, clear=True)
        self.environment.start()
        self.addCleanup(self.environment.stop)

    def test_empty_install(self):
        (self.directory / '.env').write_bytes((ROOT / '.env.sample').read_bytes())
        settings = Settings.load(self.directory)
        catalog = Corpus(settings.corpus_dir)
        self.assertEqual(len(catalog.companies), 30)
        self.assertEqual(len(catalog.articles(list(catalog.companies))), 450)
        with TestClient(create_app(settings)) as client:
            status = client.get(API + '/health').json()['data']
            self.assertEqual(status, dict(mode='live', review_ready=False, gen_configured=False, cache_only=False))
            self.assertEqual(client.get(API + '/intel/projects').json()['data'], [])
            response = client.post(API + '/intel/projects', data={'simulation_requirement': '研究企业 AI 投入',
                                                                  'companies': 'alibaba'})
            self.assertEqual(response.status_code, 409)

    def test_graph_without_external_requests(self):
        os.environ['JEV_API_KEY'] = 'fixture'
        settings = Settings.load(self.directory)
        self.assertNotIn('fixture', json.dumps(settings.masked()))
        self.assertNotIn(str(self.directory), json.dumps(settings.masked()))
        with (httpx.Client(transport=httpx.MockTransport(decision)) as transport,
              patch.object(ModelGateway, '_client', return_value=transport),
              TestClient(create_app(settings)) as client):
            result = client.post(API + '/intel/projects', data={'simulation_requirement': 'AI 投入与业务价值',
                                                                'companies': ['alibaba', 'apple']})
            self.assertEqual(result.status_code, 202)
            project = result.json()['data']
            url = API + '/intel/projects/' + project['project_id']
            deadline = monotonic() + 20
            while project['status'] not in ('graph_completed', 'failed') and monotonic() < deadline:
                sleep(.05)
                project = client.get(url).json()['data']
            self.assertEqual(project['status'], 'graph_completed', project['error'])
            self.assertEqual(project['document_count'], 30)
            trace = client.get(url + '/trace').json()['data']
            graph = client.get(API + '/graph/data/' + project['graph_id']).json()['data']
            self.assertEqual(trace['totals']['documents'], 30)
            self.assertEqual(trace['totals']['nodes'], graph['node_count'])
            self.assertGreater(graph['node_count'], 0)
        with TestClient(create_app(settings)) as client:
            self.assertEqual(client.get(API + '/intel/projects').json()['data'][0]['graph_id'], project['graph_id'])
