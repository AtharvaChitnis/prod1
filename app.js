// app.js
const appElement = document.getElementsByName('.header');
app();

function app() {
  function cookieParser() {
    //Run the app
    console.log('App is running');
    document.getElementById('acceptCookies')?.addEventListener('click', () => {
      console.log('Cookies accepted');
    });
    document.getElementById('declineCookies')?.addEventListener('click', () => {
      console.log('Cookies declined');
    });
  }
  cookieParser();
}
