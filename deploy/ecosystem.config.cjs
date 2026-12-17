// PM2: chạy bản build standalone của Next.js trên VPS (thư mục ngoài web root)
module.exports = {
  apps: [
    {
      name: "massage-anyen",
      cwd: "/www/wwwroot/massage-anyen/app",
      script: "server.js",
      env: { NODE_ENV: "production", PORT: "3010", HOSTNAME: "127.0.0.1" },
      max_memory_restart: "400M",
    },
  ],
};
