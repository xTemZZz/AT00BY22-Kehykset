import { Routes } from "@angular/router";
import { Content } from "./content/content";

export const routes: Routes = [
    {path: '', redirectTo: '/length', pathMatch: 'full'}, 
    {path: ':selectedCategory', component: Content}
]