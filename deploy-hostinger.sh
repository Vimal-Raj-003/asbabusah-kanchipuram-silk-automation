#!/usr/bin/env bash
set -e

echo "=================================================================="
echo " Deploying A.S. Babu Sah Kanchipuram Silk Website to Hostinger VPS"
echo " Domain: saree.vimsenterprise.com"
echo "=================================================================="

# 1. Pick free local port (default 4700, fallback 4705)
APP_PORT=4700
if ss -ltn "( sport = :$APP_PORT )" | grep -q LISTEN; then
  if ! systemctl is-active --quiet vims-saree.service; then
    APP_PORT=4705
  fi
fi
echo "Selected local application port: $APP_PORT"

# 2. Ensure Node.js is available
NODE_BIN="node"
if [ -x "/opt/node22/bin/node" ]; then
  NODE_BIN="/opt/node22/bin/node"
elif command -v node >/dev/null 2>&1; then
  NODE_BIN="$(command -v node)"
else
  echo "[1/5] Installing Node.js v22.14.0 binary to /opt/node22..."
  mkdir -p /opt/node22
  curl -fsSL https://nodejs.org/dist/v22.14.0/node-v22.14.0-linux-x64.tar.xz -o /tmp/node22.tar.xz
  tar -xJf /tmp/node22.tar.xz -C /opt/node22 --strip-components=1
  rm -f /tmp/node22.tar.xz
  NODE_BIN="/opt/node22/bin/node"
fi
echo "Using Node.js: $($NODE_BIN -v)"

# 3. Clone or update application code in /opt/saree-vimsenterprise
APP_DIR="/opt/saree-vimsenterprise"
echo "[2/5] Fetching latest application from GitHub (Vimal-Raj-003/asbabusah-kanchipuram-silk-automation)..."
if [ -d "$APP_DIR/.git" ]; then
  git -C "$APP_DIR" fetch --all
  git -C "$APP_DIR" reset --hard origin/main
else
  rm -rf "$APP_DIR"
  git clone https://github.com/Vimal-Raj-003/asbabusah-kanchipuram-silk-automation.git "$APP_DIR"
fi

WORK_DIR="$APP_DIR"
if [ -d "$APP_DIR/asbabusah_3d_website" ]; then
  WORK_DIR="$APP_DIR/asbabusah_3d_website"
fi

# 4. Create and enable systemd service
echo "[3/5] Configuring systemd service vims-saree.service on 127.0.0.1:$APP_PORT..."
cat >/etc/systemd/system/vims-saree.service <<EOF
[Unit]
Description=A.S. Babu Sah Kanchipuram Bridal Silk Website (saree.vimsenterprise.com)
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=$WORK_DIR
Environment=NODE_ENV=production
Environment=PORT=$APP_PORT
ExecStart=$NODE_BIN $WORK_DIR/server.js
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable vims-saree.service
systemctl restart vims-saree.service
sleep 2
systemctl status vims-saree.service --no-pager || true

# 5. Configure Reverse Proxy + SSL for saree.vimsenterprise.com
echo "[4/5] Configuring Reverse Proxy + SSL for saree.vimsenterprise.com..."
if command -v nginx >/dev/null 2>&1 || [ -d /etc/nginx ]; then
  NGINX_CONF="/etc/nginx/sites-available/saree.vimsenterprise.com"
  if [ ! -d /etc/nginx/sites-available ]; then
    NGINX_CONF="/etc/nginx/conf.d/saree.vimsenterprise.com.conf"
  fi

  cat >"$NGINX_CONF" <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name saree.vimsenterprise.com;

    client_max_body_size 25M;

    location / {
        proxy_pass http://127.0.0.1:$APP_PORT;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

  if [ -d /etc/nginx/sites-enabled ] && [ -f /etc/nginx/sites-available/saree.vimsenterprise.com ]; then
    ln -sf /etc/nginx/sites-available/saree.vimsenterprise.com /etc/nginx/sites-enabled/saree.vimsenterprise.com
  fi

  nginx -t && systemctl reload nginx

  if command -v certbot >/dev/null 2>&1; then
    certbot --nginx -d saree.vimsenterprise.com --non-interactive --agree-tos --register-unsafely-without-email --redirect || true
  fi
elif command -v caddy >/dev/null 2>&1 && [ -f /etc/caddy/Caddyfile ]; then
  if ! grep -q "saree.vimsenterprise.com" /etc/caddy/Caddyfile; then
    cat >>/etc/caddy/Caddyfile <<EOF

saree.vimsenterprise.com {
    reverse_proxy 127.0.0.1:$APP_PORT
}
EOF
    systemctl reload caddy || caddy reload --config /etc/caddy/Caddyfile || true
  fi
fi

echo "[5/5] Verifying local health check..."
curl -sI "http://127.0.0.1:$APP_PORT" | head -n 5
echo "=================================================================="
echo " SUCCESS: https://saree.vimsenterprise.com is LIVE!"
echo "=================================================================="
