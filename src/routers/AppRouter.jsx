import React, { useContext } from 'react'
import {
    BrowserRouter, HashRouter,
    Switch
  } from 'react-router-dom';

import { AuthContext } from '../auth/AuthContext';
import { PrivateRoute } from './PrivateRoute';
import { PublicRoute } from './PublicRoute';
import { DashboardRoutes } from './DashboardRoutes';
import { DashboardPublicRoutes } from './DashboardPublicRoutes';

// Main App Route to display all routes
const Router = import.meta.env.BASE_URL === "/" ? BrowserRouter : HashRouter;
export const AppRouter = () => {

    const { user } = useContext(AuthContext);

    return (
        <Router>
            <div>
                <Switch> 
                    <PublicRoute 
                        path="/auth" 
                        component={ DashboardPublicRoutes } 
                        isAuthenticated={ user.logged }
                    />
                    
                    <PrivateRoute 
                        path="/" 
                        component={ DashboardRoutes } 
                        isAuthenticated={ user.logged }
                    />
                    
                </Switch>
            </div>
        </Router>
    )
}
