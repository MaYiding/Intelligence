/**
 * mock 实现里与演示数据无关的几个接口：模式信息、健康检查、企业语料库。
 */
import { mockResponse } from '../../mock/utils'

export const getHealth = () => mockResponse({ mode: 'mock' })

/** 演示模式没有企业语料库可选 */
export const getCorpusCompanies = () => mockResponse({ companies: [] })
