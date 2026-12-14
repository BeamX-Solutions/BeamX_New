// Wakes the Loan Approval Model backend on Render, which sleeps when idle, so it is warm by
// the time the visitor submits. Any HTTP answer (even 404) means it is awake.
const TARGET = 'https://loan-approval-api-11n8.onrender.com/';

exports.handler = async () => {
  try {
    const res = await fetch(TARGET, { method: 'GET', signal: AbortSignal.timeout(9000) });
    return { statusCode: 200, body: JSON.stringify({ awake: true, status: res.status }) };
  } catch (error) {
    // Still booting (Render cold starts can take ~50s). The page carries on regardless.
    console.warn('wake-loan-backend: backend not answering yet', error && error.name);
    return { statusCode: 202, body: JSON.stringify({ awake: false }) };
  }
};
