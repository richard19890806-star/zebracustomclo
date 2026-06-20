import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, DesignElement } from "./types";
import { generateId } from "./utils";

// ================================================
// Cart Store
// ================================================

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateDesign: (id: string, design: CartItem["design"]) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const newItem: CartItem = { ...item, id: generateId() };
        set((state) => ({
          items: [...state.items, newItem],
        }));
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        }));
      },

      updateDesign: (id, design) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, design } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getSubtotal: () => {
        return get().items.reduce(
          (sum, item) => sum + item.unitPrice * item.quantity,
          0
        );
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const shipping = subtotal > 5000 ? 0 : 799; // Free shipping over $50
        return subtotal + shipping;
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: "zebra-cart",
    }
  )
);

// ================================================
// Design Store
// ================================================

interface DesignStore {
  currentProductId: string | null;
  currentPrintAreaId: string | null;
  elements: DesignElement[];
  selectedElementId: string | null;
  setCurrentProduct: (productId: string, printAreaId: string) => void;
  addElement: (element: DesignElement) => void;
  updateElement: (id: string, updates: Partial<DesignElement>) => void;
  removeElement: (id: string) => void;
  setSelectedElement: (id: string | null) => void;
  clearDesign: () => void;
  setElements: (elements: DesignElement[]) => void;
  duplicateElement: (id: string) => void;
}

export const useDesignStore = create<DesignStore>()((set, get) => ({
  currentProductId: null,
  currentPrintAreaId: null,
  elements: [],
  selectedElementId: null,

  setCurrentProduct: (productId, printAreaId) => {
    set({
      currentProductId: productId,
      currentPrintAreaId: printAreaId,
      elements: [],
      selectedElementId: null,
    });
  },

  addElement: (element) => {
    const newElement = { ...element, id: generateId() };
    set((state) => ({
      elements: [...state.elements, newElement],
      selectedElementId: newElement.id,
    }));
  },

  updateElement: (id, updates) => {
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, ...updates } : el
      ),
    }));
  },

  removeElement: (id) => {
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== id),
      selectedElementId:
        state.selectedElementId === id ? null : state.selectedElementId,
    }));
  },

  setSelectedElement: (id) => set({ selectedElementId: id }),

  clearDesign: () => set({ elements: [], selectedElementId: null }),

  setElements: (elements) => set({ elements }),

  duplicateElement: (id) => {
    const element = get().elements.find((el) => el.id === id);
    if (!element) return;
    const duplicate = { ...element, id: generateId(), x: element.x + 20, y: element.y + 20 };
    set((state) => ({
      elements: [...state.elements, duplicate],
      selectedElementId: duplicate.id,
    }));
  },
}));
