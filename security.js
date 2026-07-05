let isAuth = JSON.parse(sessionStorage.getItem('userInfos'));

if(!isAuth){
    window.location.href = './login.html';
}

