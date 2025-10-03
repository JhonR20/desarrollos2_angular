import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
@Component ({
    templateUrl: 
     './counter-page.component.html',
    styleUrl: './counter-page.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class CounterPageComponent {
    counter : number = 0;
    counterSignal = signal(0);

    constructor() {
        setInterval(() => {
            this.counter += 1;
            this.counterSignal.update((currentValue) => currentValue + 1);
        }, 1000);
        console.log(this.counter);
    }

    add(value: number) {
        this.counter += value;
        this.counterSignal.update((currentValue) => currentValue + value);
    }
    decremento(value: number){
        this.counter -= value;
    }
    reset(){
        this.counter = 0;
        this.counterSignal.set(0);
    }
}