
import { create } from "zustand";
import type { MenuItem, MenuItemRequest } from "../types/menu.types";
import { data } from "react-router-dom";
import { addMenuItem, deleteMenuItem, getAddedMenuItems, updatedMenuItem } from "../service/menuService";

interface menuState{
    menuItems:MenuItem[];
    loading:boolean;
    error:string | null;

    additem:(
        restaurantId:string,
        data:MenuItemRequest)=>Promise<MenuItem>;

    updateItem:(
        restaurantId:string,
        itemId:string,
        data:MenuItemRequest)=>Promise<MenuItem>   

    fetchMenuItems:(restaurantId:string)=>Promise<void>;  
    deleteMenuitem:(restaurantId:string,itemId:string)=>Promise<void>  

}

export const useMenuStore=create<menuState>((set)=>({
    menuItems:[],
    loading:false,
    error:null,

    additem:async(restaurantId,data)=>{
        try{
            set({loading:true,error:null})
            const result=await addMenuItem(restaurantId,data)
            const newItem:MenuItem=result.menu_item;
            set((state)=>({
                menuItems:[newItem,...state.menuItems]
            }));
            return newItem
        }catch(error:any){
            const message=error.result?.data?.message || "Falied to add menu item"
            set({error:message})
            throw error;

        }finally{
            set({loading:false})
        }

    },
  
updateItem: async (restaurantId, itemId, data) => {
    try {
        set({ loading: true, error: null });

        const result = await updatedMenuItem(
            restaurantId,
            data,
            itemId
        );

        const updatedItem: MenuItem = result.menu_item;

        set((state) => ({
            menuItems: state.menuItems.map((item) =>
                String(item.id) === String(itemId)
                    ? updatedItem
                    : item
            ),
        }));

        return updatedItem;

    } catch (error: any) {
        const message =
            error.response?.data?.message ||
            "Failed to update menu item";

        set({ error: message });
        throw error;

    } finally {
        set({ loading: false });
    }
},

    
    fetchMenuItems:async(restaurantId)=> {
        try{
            set({loading:true,error:null});
            const response=await getAddedMenuItems(restaurantId);
            set({menuItems:response.menu_items});
        }catch(error:any){
            set({
                error:error.response?.data?.message || "Failed to fetch menu items",
            });
            throw error;

        }finally{
            set({loading:false})
        }
        
    },
    deleteMenuitem:async(restaurantId, itemId)=> {
        try{
            set({loading:true,error:null});
            await deleteMenuItem(restaurantId,itemId)
            set((state)=>({
                menuItems:state.menuItems.filter(
                    (item)=>String(item.id)!==String(itemId)
                ),
            }))
        }catch(error:any){
            const message=error.response?.data?.message || "Failed to delete message item"
            set({error:message});
            throw error


        }finally{
            set({loading:false})
        }
    }
}))