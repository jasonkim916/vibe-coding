import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Home from "./components/Home";
import Story from "./components/Story";
import Donate from "./components/Donate";
import MyPage from "./components/MyPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "story", Component: Story },
      { path: "donate", Component: Donate },
      { path: "mypage", Component: MyPage },
    ],
  },
]);
