var bookmarks = [];

if (localStorage.getItem("bookmarks")) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
  displayBookmarks();
}

document.getElementById("submitBtn").addEventListener("click", addBookmark);

function addBookmark() {
  var name = document.getElementById("siteName").value.trim();
  var url = document.getElementById("siteURL").value.trim();

  if (name === "" || url === "") {
    alert("Please enter bath name and URL");
    return;
  }

  bookmarks.push({ name, url });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();

  document.getElementById("siteName").value = "";
  document.getElementById("siteURL").value = "";
}

function displayBookmarks() {
  var tbody = document.querySelector("#bookmarkTable tbody");
  tbody.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    var row = `
      <tr>
        <td class="p-3">${index + 1}</td>
        <td class="p-3">${bookmark.name}</td>
        <td class="p-3"><a href="${bookmark.url}" target="_blank">Visit</a></td>
        <td class="p-3"><button class="btn btn-danger" onclick="deleteBookmark(${index})">Delete</button></td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

function validateNameInput() {
  var siteNameInput = document.getElementById("siteName");
  var regexName = /^[A-Z][a-z]{3,6}$/;
  var alertName = document.getElementById("alertName");
  if (regexName.test(siteNameInput.value.trim())) {
    siteNameInput.classList.add("is-valid");
    siteNameInput.classList.remove("is-invalid");
    alertName.classList.replace("d-block", "d-none");
  } else {
    siteNameInput.classList.add("is-invalid");
    siteNameInput.classList.remove("is-valid");
    alertName.classList.replace("d-none", "d-block");
  }
}
document
  .getElementById("siteName")
  .addEventListener("input", validateNameInput);

function siteUrlInput() {
  var siteUrlInput = document.getElementById("siteURL");
  var regexUrl = /^https?:\/\/(www\.)?\.[a-z]{6,10}$/;

  if (regexUrl.test(siteUrlInput.value.trim())) {
    siteUrlInput.classList.add("is-valid");
    siteUrlInput.classList.remove("is-invalid");
  } else {
    siteUrlInput.classList.add("is-invalid");
    siteUrlInput.classList.remove("is-valid");
  }
}
document.getElementById("siteURL").addEventListener("input", siteUrlInput);
