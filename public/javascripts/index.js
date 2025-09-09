window.addEventListener('click', (e) => {
    console.log(e.target.id);
    if (e.target.id) {
        fetch(`http://localhost:3000/${e.target.id}`, {
            method : "DELETE"
        }).then((res) => res.json())
        .then(res => console.log(res))
    }
})