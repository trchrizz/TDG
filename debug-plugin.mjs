// temporary debug: log every transform call for src/sim modules
export default function debugLog() {
  return {
    name: 'debug-log',
    enforce: 'post',
    transform(code, id) {
      if (id.includes('src/sim') || id.includes('src\\sim')) {
        console.log('[DEBUG transform] id =', JSON.stringify(id), '| first 60 chars:', JSON.stringify(code.slice(0, 60)));
      }
    },
  };
}
