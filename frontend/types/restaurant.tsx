export interface RestaurantShort {
    id: number;
    name: string;
    slug: string;
}
export interface Restaurant {
    id: number;
    name: string;
    address: string;
    slug: string;
    description: string | null;
    phone_number: string | null;
    created_at: string;
    logo_url: string | null;
    image_url: string | null;
    is_visible: boolean;
}
