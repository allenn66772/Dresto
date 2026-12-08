
import { useEffect, useState, type ReactNode } from "react";
import Header from "../hotelcomponents/Header";
import Footer from "../hotelcomponents/Footer";
import {
    Sidebar,
    type SidebarTab,
} from "../hotelcomponents/Sidebar";
import { useRestaurantStore } from "../features/restuarant/restaurant.store";

interface HotellayoutProps {
    children: ReactNode;
    activeTab?: SidebarTab;
    onSelectTab?: (tab: SidebarTab) => void;
    restaurantName?: string;
    complaintsCount?: number;
    onLogout?: () => void;
}

function Hotellayout({
    children,
    activeTab: controlledTab,
    onSelectTab,
    restaurantName,
    complaintsCount,
    onLogout,
}: HotellayoutProps) {
    const [internalTab, setInternalTab] =
        useState<SidebarTab>("overview");

    const activeTab = controlledTab ?? internalTab;

    const restaurants = useRestaurantStore(
        (state) => state.restaurants
    );

    const fetchRestaurants = useRestaurantStore(
        (state) => state.fetchRestaurants
    );

    useEffect(() => {
        // Fetch only when the store has not been populated.
        if (restaurants.length === 0) {
            fetchRestaurants();
        }
    }, [restaurants.length, fetchRestaurants]);

    const handleSelectTab = (tab: SidebarTab) => {
        setInternalTab(tab);
        onSelectTab?.(tab);
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <div className="flex flex-1 flex-col lg:flex-row">
                <Sidebar
                    activeTab={activeTab}
                    onSelectTab={handleSelectTab}
                    restaurantName={restaurantName}
                    complaintsCount={complaintsCount}
                    onLogout={onLogout}
                />

                <main className="flex-1">
                    {children}
                </main>
            </div>

            <Footer />
        </div>
    );
}

export default Hotellayout;
