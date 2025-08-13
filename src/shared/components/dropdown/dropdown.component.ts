import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DropdownOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  standalone: true,
  imports: [CommonModule],
})
export class DropdownComponent {
  options = input<DropdownOption[]>([]);
  selected = output<DropdownOption | null>();

  onChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    this.selected.emit(
      this.options().find((option) => option.value === value) || null
    );
  }
}
