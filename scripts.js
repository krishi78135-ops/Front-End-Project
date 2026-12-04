document.getElementById("travelForm").addEventListener("submit",function(event)
{
    event.preventDefault();
    let title = document.getElementById("title").value.trim();
    let story = document.getElementById("story").value.trim();
    let error = document.getElementById("error");
    error.innerHTML = "";
    if(title === "" || story === "")
    {
        error.innerHTML = "Please enter both title and story";
        return;
    }
    let article = document.createElement("article");
    let heading = document.createElement("h3");
    heading.textContent = title;
    let paragraph = document.createElement("p");
    paragraph.textContent = story;
    article.appendChild(heading);
    article.appendChild(paragraph);
    document.getElementById("stories").appendChild(article);
    document.getElementById("travelForm").reset();
    alert("Travel story posted successfully!");
});
