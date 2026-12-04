import createMDX from '@next/mdx';
import { type NextConfig } from 'next';

const nextConfig: NextConfig = {
	cacheComponents: true,
	pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
	partialPrefetching: true,
};

export default createMDX({})(nextConfig);
