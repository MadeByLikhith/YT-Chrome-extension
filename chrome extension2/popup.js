
document.getElementById("toggle").onclick = async () => {
  const data = await chrome.storage.local.get(["studyMode"]);
  const newState = !data.studyMode;
  await chrome.storage.local.set({studyMode:newState});
  chrome.tabs.query({active:true,currentWindow:true},tabs=>{
    chrome.tabs.reload(tabs[0].id);
  });
};
