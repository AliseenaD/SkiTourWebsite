import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Mountain from "./pages/Mountain.tsx";
import Explore from "./pages/Explore.tsx";
import Bucketlist from "./pages/Bucketlist.tsx";
import Profile from "./pages/Profile.tsx";
import Community from "./pages/Community.tsx";
import Account from "./pages/Account.tsx";
import { Auth0Provider } from "@auth0/auth0-react";
import { AuthTokenProvider } from "./contexts/AuthTokenContext.tsx";
import { UserContextProvider } from "./contexts/UserContext.tsx";

/**
 * Renders the whole application.
 * @returns App
 */
function App() { 
  const domain = process.env.REACT_APP_AUTH0_DOMAIN
  const clientId = process.env.REACT_APP_AUTH0_CLIENT_ID
  const audience = process.env.REACT_APP_AUTH0_AUDIENCE
  
  // Ensure to check for necessary config info
  if (!domain || !clientId || !audience) {
    return (
      <div>Error: Missing Auth0 configuration</div>
    );
  }
  
  return (
    <BrowserRouter>
      <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: `${window.location.origin}/account`,
        audience: audience,
        scope: "profile email",
      }}
    >
        <AuthTokenProvider>
          <UserContextProvider>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/mountain/:id" element={<Mountain />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/bucketlist" element={<Bucketlist />} />
                <Route path="/profile/:id" element={<Profile />} />
                <Route path="/community" element={<Community />} />
                <Route path="/account" element={<Account />} />
              </Routes>
          </UserContextProvider>
        </AuthTokenProvider>
      </Auth0Provider>
    </BrowserRouter>
  )
}

export default App;
