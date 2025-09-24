const header = document.querySelector('.value-header')!
const syncBtn = document.querySelector('#syncBtn')!;
const valueInput = document.querySelector<HTMLInputElement>('#value-input')!;

async function setNewStorageValue() {
  const value = valueInput.value;
  if (!value) {
    await chrome.storage.local.remove('value');
    return header.textContent = "Value is not set";
  }
  await chrome.storage.local.set({ value });
  header.textContent = `Value is: ${value}`;
}

(async () => {
  const { value } = await chrome.storage.local.get("value");
  syncBtn.addEventListener('click', setNewStorageValue)

  if (value) {
    valueInput.value = value;
    return header.textContent = `Value is: ${value}`;
  }

  header.textContent = "Value is not set";
})()