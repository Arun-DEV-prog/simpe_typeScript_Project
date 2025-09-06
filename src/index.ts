const getUsername=document.querySelector('#user') as HTMLInputElement;


const formSubmit=document.querySelector('#form') as HTMLFormElement;

const main_container=document.querySelector('.main_container') as HTMLElement;


interface userData{
     id:number;
     login:string;
     avatar_url:string;
     location:string;
     url:string;

}

const showResultUI=(singleUser:userData)=>{
        main_container.insertAdjacentHTML(
            'beforeend',
            `<div class='card'>
            <img src=${singleUser.avatar_url} />
            <hr/>
            <div class='card_footer'>
              <img src=${singleUser.avatar_url} />
              <a href ="${singleUser.url}" Github </a>
            </div>
            </div>`
        )
}

 async function myCostumFetch<T>(url:string, options?:RequestInit):Promise<T>{
   const response=await fetch(url,options);
   if(!response.ok){
     throw new Error(`Network response was not ok -status : ${response.status}`)
   };

   const data= await response.json();
   console.log(data)
   return data;
}

function fetchUserData(url:string){
  myCostumFetch<userData[]> (url,{}).then((userInfo)=>{
    for(const singleUser of userInfo){
         showResultUI(singleUser);
    }
  });
}


//define call function
fetchUserData('https://api.github.com/users');



formSubmit.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!main_container) return;

  const searchInput = getUsername.value.toLowerCase().trim();
  try {
    const url = 'https://api.github.com/users';
    const allUsers = await myCostumFetch<userData[]>(url, {});

    const matchingUsers = allUsers.filter((user) =>
      user.login.toLowerCase().includes(searchInput)
    );

    main_container.innerHTML = '';

    if (matchingUsers.length === 0) {
      main_container.insertAdjacentHTML(
        'beforeend',
        `<p class='empty-msg'>No matching user found</p>`
      );
    } else {
      for (const singleUser of matchingUsers) {
        showResultUI(singleUser);
      }
    }
  } catch (error) {
    console.error('Error fetching users:', error);
  }
});