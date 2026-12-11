#!/bin/zsh
set -u
cd -- "${0:A:h}" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
port="${MICRONFORGE_PORT:-4387}"
page="http://127.0.0.1:${port}/"
ready() {
  /usr/bin/curl -fsS --max-time 1 "${page}api/health" 2>/dev/null | /usr/bin/grep -q '"application":"micronforge-teklif"'
}
if ready; then
  /usr/bin/open "$page"
  exit 0
fi
if ! command -v node >/dev/null; then
  echo 'Node.js bulunamadı. Çevrimdışı sürüm tarayıcıda açılıyor.'
  /usr/bin/open index.html
  exit 0
fi
node server.mjs &
service_pid=$!
for attempt in {1..40}; do
  if ready; then
    /usr/bin/open "$page"
    echo "Atölye açık: $page"
    echo 'Yerel sunucuyu kapatmak için Control-C tuşlarına basın.'
    trap 'kill "$service_pid" 2>/dev/null; exit 0' INT TERM HUP
    wait "$service_pid"
    exit $?
  fi
  if ! kill -0 "$service_pid" 2>/dev/null; then break; fi
  sleep 0.15
done
kill "$service_pid" 2>/dev/null || true
echo 'Atölye sunucusu başlatılamadı. Bağlantı noktası kullanımda olabilir.'
exit 1
