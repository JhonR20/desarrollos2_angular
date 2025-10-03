
import {ChangeDetectionStrategy, Component, computed, signal, WritableSignal} from '@angular/core';
import {UpperCasePipe} from '@angular/common';


@Component({
  selector: 'app-car',
  templateUrl: './car.component.html',
  // styleUrls: ['./car.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CarComponent {
  brand = signal('Renault');
  student = signal('Pepito perez - codigo');
  year = signal(2020);
  getCarDescription = computed(() => `${this.brand()} - ${this.year()}`);
  capitalizedStudent = computed(() => '' + this.student().toUpperCase() + ' - codigo');
  
  
  
  changeCar() {
    this.brand.set('Kia');
    this.year.set(2021);
  }

  resetForm() {
    this.brand.set('Renault');
    this.year.set(2020);
  }

  changeYear() {
    this.year.set(2025);
  }
}
