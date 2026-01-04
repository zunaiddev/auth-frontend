interface OAuth {
    google: string,
    github: string
}

const google = {
    clientId: "979205526144-g6ddge8mdfr6a45ol9onkcfpo3skod1k.apps.googleusercontent.com",
    redirectUri: "http://localhost:5173/oauth/google/callback/"
}

const github = {
    clientId: "00000000000000000000",
    redirectUri: "http://localhost:5173/auth/github/callback"
}

const oauth: OAuth = {
    google: `https://accounts.google.com/o/oauth2/v2/auth?scope=email%20profile&response_type=code&redirect_uri=${google.redirectUri}&client_id=${google.clientId}`,
    github: ""
}

export default oauth;