cd "$(dirname "$0")"
{ cat head.html; cat data.js art.js game.js render.js app.js; echo "boot();"; echo "</script>"; echo "</body></html>"; } > ../index.html
python3 - <<'P'
s=open('../index.html').read();a=s.index("<script>\n'use strict';")+8;b=s.rindex('</script>');open('/tmp/gc.js','w').write(s[a:b])
P
node --check /tmp/gc.js && echo SYNTAX_OK
