import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-people-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './people-list.html',
  styleUrls: ['./people-list.css'],
})
export class PeopleListComponent implements OnInit {
  people = [
    { id: 1, name: 'Nawaz', age: 23, gender: 'Male', mobile: '9876543210' },
    { id: 2, name: 'Ayesha Khan', age: 21, gender: 'Female', mobile: '9123456780' },
    { id: 3, name: 'Rahul Sharma', age: 25, gender: 'Male', mobile: '9988776655' },
    { id: 4, name: 'Sneha Patil', age: 22, gender: 'Female', mobile: '9876501234' },
    { id: 5, name: 'Imran Ali', age: 24, gender: 'Male', mobile: '9090909090' },
    { id: 6, name: 'Priya Verma', age: 26, gender: 'Female', mobile: '8899776655' },
  ];

  ngOnInit(): void {}
}
