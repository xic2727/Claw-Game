#!/bin/bash

PORT=3002

# 检查端口是否被占用
if lsof -i:$PORT > /dev/null 2>&1; then
    echo "端口 $PORT 已被占用，正在杀掉进程..."
    lsof -ti:$PORT | xargs kill -9 2>/dev/null
    sleep 1
fi

echo "启动服务在端口 $PORT..."

# 后台运行服务
nohup npm run dev > server.log 2>&1 &

echo "服务已启动，PID: $!"
echo "日志文件: server.log"