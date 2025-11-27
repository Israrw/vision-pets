function currentUser(){
  try { return JSON.parse(localStorage.getItem('pv_active_user')); }
  catch { return null; }
}

function requireLogin(redirect="registro.html"){
  if(!currentUser()){
    alert("Debes iniciar sesión");
    location.href = redirect;
    return false;
  }
  return true;
}
