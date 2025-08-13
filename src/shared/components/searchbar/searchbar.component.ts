import { Component, OnDestroy, OnInit, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-searchbar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './searchbar.component.html',
})
export class SearchbarComponent implements OnInit, OnDestroy {
  search = new FormControl<string>('', [Validators.required]);
  searchChange = output<string | null>();
  private subscription = new Subscription();

  ngOnInit(): void {
    this.subscription = this.search.valueChanges.subscribe((value) => {
      this.searchChange.emit(value);
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
