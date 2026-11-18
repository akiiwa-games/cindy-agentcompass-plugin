/* Real-Cindy kit: the logic page of the catalog probe. It dumps tasks.models() once when it loads and again on every `dump` call. */
(() => {
  async function dump(callId) {
    const catalog = await cindy.tasks.models();
    const models = Array.isArray(catalog) ? catalog : (catalog?.models || []);  // Cindy answers {models: [...]}
    const reply = await cindy.node.request({method: 'write', params: {models}, ...(callId ? {callId, cancelWithCall: true} : {}), timeoutMs: 30000});
    if (!reply.ok) throw Error(reply.message || 'node bridge unavailable');
    return reply.result;
  }
  dump().catch(() => {});
  cindy.onHostMessage(msg => {
    if (msg.type !== 'tool-call') return;
    dump(msg.callId).then(
      result => cindy.send({type: 'tool-result', callId: msg.callId, ok: true, result}),
      error => cindy.send({type: 'tool-result', callId: msg.callId, ok: false, errorCode: 'PROBE_FAILED', message: String(error.message || error)}));
  });
})();
