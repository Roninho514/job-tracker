import { Component, input, output,  } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-input-filter',
  styleUrl: './input-filter.scss',
  templateUrl: './input-filter.html',
})
export class InputFilter {
  placeholder = input('');
  valueChange = output<string>();

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.valueChange.emit(value);
  }

}
