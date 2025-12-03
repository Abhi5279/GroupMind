export function moderateMessage(message) {
  const badWords = ["idiot", "stupid", "hate", "kill", "dumb", "fool", "nonsense"];
  const found = badWords.find((word) =>
    message.toLowerCase().includes(word)
  );

  if (found) {
    return { safe: false, reason:` ⚠ Please avoid using words like "${found}".` };
  }
  return { safe: true };
}