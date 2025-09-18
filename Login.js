import React from 'react'
import {loginUrl} from './spotify';

function Login() {
  return (
    <div className='login'>
        <h1>Login page</h1>
        <image
        scr="spotify-clone-app/public/spotify-icon.jpg"
        alt="no image is found"/>

        <button><a href={loginUrl}>Login with spotify</a></button>



    </div>

  )
}

export default Login