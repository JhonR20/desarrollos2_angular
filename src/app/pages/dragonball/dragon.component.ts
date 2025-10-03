import { Component, computed, signal } from "@angular/core";
import { NgClass } from "@angular/common";


interface Character {
    id:number;
    name:string;
    power:number;
}

@Component({
    selector: 'app-dragon',
    templateUrl: './dragon.component.html'
})

export class DragonComponent {
    name = signal('Gohan');
    power = signal(100);
    characters = signal<Character[]>([
        {id:1, name:'Goku', power:8008},
        {id:2, name:'Vegeta', power:7500},
        {id:3, name:'Trunks', power:5000},
        {id:4, name:'Yamcha', power:500}
    ]);

    

    powerClass = computed(() => {
        return {
            'text-danger': true
        };
    });

    addCharacter():void {
        if(!this.name() || this.power() || this.power() < 0) {
            return
        };

        const newCharacter = {
            id: this.characters().length + 1,
            name: this.name(),
            power: this.power(),
            //const newListCharacters = [...this.characters(), newCharacter];
            //this.characters().push(newCharacter);
            
        }
        this.characters.update(list => [...list, newCharacter]);
        this.resetFields();
    }

    resetFields() {
        this.name.set('');
        this.power.set(0);
    }

    
}

/* The resetFields function is already implemented as a method inside the DragonComponent class.
/* The resetFields function is already implemented as a method inside the DragonComponent class.
    The standalone function below is unnecessary and can be removed. */
