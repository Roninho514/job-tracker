import { Service, signal } from '@angular/core';

@Service()
export class Loading {
    isLoading = signal(false);
    
    show(): void {
        this.isLoading.set(true);
    }

    hide(): void{
        this.isLoading.set(false);
    }
}
