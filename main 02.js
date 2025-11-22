
// დავალება 2 - fetch–ით მონაცემების წამოღება და DOM-ში გამოტანა

// (ამოიტანს პოსტებს JSONPlaceholder-იდან და გამოიტანს <div> ბლოკებში)


const container = document.getElementById("posts");

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(data => {
    data.forEach(post => {
      const div = document.createElement("div");
      div.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <hr>
      `;
      container.appendChild(div);
    });
  })
  .catch(err => console.error(err));
