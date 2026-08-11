import SiteRoot from "../pages/site/SiteRoot";
import NotFound from "../pages/error/NotFound";
import Home from "../pages/site/Home";
import Bizness from "../pages/site/Bizness";
import FAQ from "../pages/site/FAQ";
import Contact from "../pages/site/Contact";
import PrivacyPolicy from "../pages/site/PrivacyPolicy";
import ScrollToTop from "../components/common/ScrollToTop";
import Support from "../pages/site/Support";

export const ROUTES = [
  {
    path: "/",
    element: (
      <ScrollToTop>
        <SiteRoot />
      </ScrollToTop>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "bizness",
        element: <Bizness />,
      },
      {
        path: "faq",
        element: <FAQ />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "privacyPolicy",
        element: <PrivacyPolicy />,
      },
      {
        path:"support",
        element: <Support />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];
