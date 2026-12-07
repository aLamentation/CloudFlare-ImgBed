import { errorHandling, telemetryData, checkDatabaseConfig } from '../utils/middleware';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, authCode',
    'Access-Control-Max-Age': '86400',
};

// 处理跨域预检请求：浏览器携带 Authorization 头直连上传时会先发送 OPTIONS
async function handleCorsOptions(context) {
    if (context.request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders });
    }

    return context.next();
}

export const onRequest = [handleCorsOptions, checkDatabaseConfig, errorHandling, telemetryData];
