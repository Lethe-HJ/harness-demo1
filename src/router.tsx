import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { Settings } from './pages/Settings'
import { AccountSettings } from './pages/AccountSettings'
import { SecuritySettings } from './pages/SecuritySettings'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'settings',
        Component: Settings,
        children: [
          {
            path: 'account',
            element: <AccountSettings />,
          },
          {
            path: 'security',
            element: <SecuritySettings />,
          },
        ],
      },
    ],
  },
])