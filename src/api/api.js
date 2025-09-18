import axios from "axios";

const BASE_URL = "http://localhost:5000";

export const createSession = async () => {
  const res = await axios.post(`${BASE_URL}/session`);
  return res.data.sessionId;
};

export const sendMessage = async (sessionId, message) => {
  const res = await axios.post(`${BASE_URL}/chat`, { sessionId, message });
  return res.data.reply;
};

export const resetSession = async (sessionId) => {
  await axios.delete(`${BASE_URL}/session/${sessionId}`);
};
        