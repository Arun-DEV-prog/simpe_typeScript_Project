var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const getUsername = document.querySelector('#user');
const formSubmit = document.querySelector('#form');
const main_container = document.querySelector('.main_container');
const showResultUI = (singleUser) => {
    main_container.insertAdjacentHTML('beforeend', `<div class='card'>
            <img src=${singleUser.avatar_url} />
            <hr/>
            <div class='card_footer'>
              <img src=${singleUser.avatar_url} />
              <a href ="${singleUser.url}" Github </a>
            </div>
            </div>`);
};
function myCostumFetch(url, options) {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch(url, options);
        if (!response.ok) {
            throw new Error(`Network response was not ok -status : ${response.status}`);
        }
        ;
        const data = yield response.json();
        console.log(data);
        return data;
    });
}
function fetchUserData(url) {
    myCostumFetch(url, {}).then((userInfo) => {
        for (const singleUser of userInfo) {
            showResultUI(singleUser);
        }
    });
}
//define call function
fetchUserData('https://api.github.com/users');
formSubmit.addEventListener('submit', (e) => __awaiter(void 0, void 0, void 0, function* () {
    e.preventDefault();
    if (!main_container)
        return;
    const searchInput = getUsername.value.toLowerCase().trim();
    try {
        const url = 'https://api.github.com/users';
        const allUsers = yield myCostumFetch(url, {});
        const matchingUsers = allUsers.filter((user) => user.login.toLowerCase().includes(searchInput));
        main_container.innerHTML = '';
        if (matchingUsers.length === 0) {
            main_container.insertAdjacentHTML('beforeend', `<p class='empty-msg'>No matching user found</p>`);
        }
        else {
            for (const singleUser of matchingUsers) {
                showResultUI(singleUser);
            }
        }
    }
    catch (error) {
        console.error('Error fetching users:', error);
    }
}));
export {};
//# sourceMappingURL=index.js.map