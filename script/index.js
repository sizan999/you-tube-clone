function loadcategories() {
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
        .then((res) => res.json())
        .then((data) => displayCategories(data.categories))
}


function loadVideo() {
    fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
        .then((res) => res.json())
        .then((data) => displayVideos(data.videos))
}

const loadcategoryVideos = (id) => {
    console.log(id);
    const url = `
    https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
    console.log(url);
    fetch(url)
        .then((res) => res.json())
        .then((data) => displayVideos(data.category));
}


const displayVideos = (videos) => {
    const videoContainer = document.getElementById("video-container");
    videoContainer.innerHTML = " "
    if (videos.length == 0) {
        videoContainer.innerHTML = `
  <div class=" py-70 col-span-full flex flex-col justify-center items-center text-center">
            <img class="w-[120px]" src="/asset/Icon.png" alt="">
            <h2 class="text-2xl font-bold">Oops!! Sorry, There is no content here</h2>
        </div>
`;
        return;
    }
    videos.forEach(video => {
        console.log(video);
        const videoCard = document.createElement("div");
        videoCard.innerHTML = `
    <div class="card bg-base-100 ">
            <figure class="relative">
                <img class="w-full h-[150px] object-cover" src="${video.thumbnail}" />
                <span class="absolute bottom-2 right-2 text-sm rounded text-white bg-black px-2">3hrs 56 min ago</span>
            </figure>
            <div class="flex gap-3 px-0 py-5">
                <div class="profile">
                    <div class="avatar">
                        <div class="ring-primary ring-offset-base-100 w-6  rounded-full ring-2 ring-offset-2">
                            <img src="${video.authors[0].profile_picture}"/>
                        </div>
                    </div>
                </div>
                <div class="intro">
                    <h2 class="text-sm font-semibold">Midnight Serenade</h2>
                    <p class="text-sm text-gray-400 flex gap-1">${video.authors[0].profile_name}<img class="h-5" src="https://img.icons8.com/?size=48&id=QMxOVe0B9VzG&format=png" alt=""></p>
                    <p class="text-sm text-gray-400">${video.others.views}views</p>
                </div>
            </div>
        </div>
    `
        videoContainer.append(videoCard)
    })

}

function displayCategories(categories) {
    const categoryContainer = document.getElementById("category-container");
    for (let cat of categories) {
        // console.log(cat);
        const categoriDiv = document.createElement("div")
        categoriDiv.innerHTML = `
         <button onclick="loadcategoryVideos(${cat.category_id})" class="btn btn-sm hover:bg-[#e91531] hover:text-white">${cat.category}</button>
        `;
        categoryContainer.append(categoriDiv);
    }
}

loadcategories();

