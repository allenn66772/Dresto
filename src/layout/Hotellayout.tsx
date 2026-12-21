
import { useEffect, useState, type ReactNode } from "react";
import Header from "../hotelcomponents/Header";
import Footer from "../hotelcomponents/Footer";
import {
    Sidebar,
    type SidebarTab,
} from "../hotelcomponents/Sidebar";

import { useRestaurantStore } from "../store/restaurant.store";
import { useAuthStore } from "../features/auth/auth.store";
import { useStaffAuthStore } from "../store/staffAuthStore";

interface HotellayoutProps {
    children: ReactNode;
    activeTab?: SidebarTab;
    onSelectTab?: (tab: SidebarTab) => void;
    restaurantName?: string;
    complaintsCount?: number;
}

function Hotellayout({
    children,
    activeTab: controlledTab,
    onSelectTab,
    restaurantName,
    complaintsCount,
}: HotellayoutProps) {

    // Owner authentication
    const token = useAuthStore((state) => state.token);
    const authType = useAuthStore((state) => state.authType);

    const isOwnerLoggedIn =
        Boolean(token) && authType === "owner";

    // Staff authentication
    const staff = useStaffAuthStore((state) => state.staff);
    const staffAuthenticated = useStaffAuthStore(
        (state) => state.isAuthenticated
    );

    const isStaffLoggedIn =
        staffAuthenticated && Boolean(staff);

    // Show sidebar for either authenticated role
    const isLoggedIn = isOwnerLoggedIn || isStaffLoggedIn;

    const [internalTab, setInternalTab] =
        useState<SidebarTab>("overview");

    const activeTab = controlledTab ?? internalTab;

    // Restaurant store
    const restaurants = useRestaurantStore(
        (state) => state.restaurants
    );

    const fetchRestaurants = useRestaurantStore(
        (state) => state.fetchRestaurants
    );

    // Fetch restaurants only for owners
    useEffect(() => {
        if (isOwnerLoggedIn && restaurants.length === 0) {
            fetchRestaurants();
        }
    }, [
        isOwnerLoggedIn,
        restaurants.length,
        fetchRestaurants,
    ]);

    const handleSelectTab = (tab: SidebarTab) => {
        setInternalTab(tab);
        onSelectTab?.(tab);
    };

    return (
        <div className="flex min-h-screen flex-col">

            <Header />

            <div className="flex flex-1 flex-col lg:flex-row">

                {isLoggedIn && (
                    <Sidebar
                        activeTab={activeTab}
                        onSelectTab={handleSelectTab}
                        restaurantName={
                            isStaffLoggedIn
                                ? staff?.restaurant_name || restaurantName
                                : restaurantName
                        }
                        complaintsCount={complaintsCount}
                    />
                )}

                <main className="flex-1">
                    {children}
                </main>

            </div>

            <Footer />

        </div>
    );
}

export default Hotellayout;
