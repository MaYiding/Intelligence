"""Local backend launcher."""
import argparse

import uvicorn


def main():
    parser = argparse.ArgumentParser(description='启动 MiroFish Intelligence API')
    parser.add_argument('--host', default='127.0.0.1')
    parser.add_argument('--port', type=int, default=8600)
    options = parser.parse_args()
    uvicorn.run('mirofish_intel.api:app', host=options.host, port=options.port)


if __name__ == '__main__':
    main()
