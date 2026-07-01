const xhr = new XMLHttpRequest();

xhr.open("GET", "https://dummyjson.com/recipes", true);

xhr.onload = function () {
  if (xhr.status >= 200 && xhr.status < 300) {
    const data = JSON.parse(xhr.responseText);
    console.log(data);
  } else {
    console.error("Request failed with status:", xhr.status);
  }
};

xhr.onerror = function () {
  console.error("Network error");
};

xhr.send(null);