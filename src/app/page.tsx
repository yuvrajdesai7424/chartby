// Assuming this is your root page file (e.g., app/page.tsx)
import { redirect } from "next/navigation";
// import { HomeScreen } from "./home-screen"; // No longer needed for redirect

// Temporarily redirect all traffic from the root path ("/") to "/login"
export default function RootPageRedirect() {
    redirect("/login");
}




// import { HomeScreen } from "./home-screen";

// export default HomeScreen;