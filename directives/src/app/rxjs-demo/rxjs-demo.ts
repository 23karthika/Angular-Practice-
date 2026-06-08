import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BehaviorSubject, catchError, combineLatest, concatMap, debounceTime, delay, distinctUntilChanged, filter, forkJoin, interval, map, of, Subject, switchMap, take, takeUntil, tap, timer } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css',
})
export class RxjsDemo implements OnInit, OnDestroy {
  
  private destroy = new Subject<void>();

  //Outputs for each demo
  mapOutput:              string[] = [];
  filterOutput:           string[] = [];
  tapOutput:              string[] = [];
  debounceOutput:         string[] = [];
  switchMapOutput:        string[] = [];
  catchErrorOutput:       string[] = [];
  subjectOutput:          string[] = [];
  behaviorOutput:         string[] = [];
  combineLatestOutput:    string[] = [];
  forkJoinOutput:         string[] = [];
  intervalOutput:         string[] = [];
  timerOutput:            string[] = [];
  distinctOutput:         string[] = [];
  concatMapOutput:        string[] = [];

  searchControl = new FormControl('');
  searchResult: any[] = [];
  searching = false;

  private subject = new Subject<string>();
  private behaviorSubject = new BehaviorSubject<string>('Initial Value');

  constructor(private http: HttpClient){}

  ngOnInit() {
    this.setupSearchDemo();
    this.setupSubjectDemo();
    this.setupIntervalDemo();
    this.setupBehaviorSubjectDemo();
  }

  runMap(){
    this.mapOutput = [];
    of(1,2,3,4,5)
      .pipe(
        map(n => n * 2)
      )
      .subscribe(val => {
        this.mapOutput.push(`${val}`);
      });
  }

  runFilter(){
    this.filterOutput = [];
    of(1,2,3,4,5,6,7,8,9,10)
      .pipe(
        filter(n => n % 2 === 0)
      )
      .subscribe(val => {
        this.filterOutput.push(`${val}`);
      });
  }

  runTap(){
    this.tapOutput = [];
    of(1,2,3)
      .pipe(
        tap(n => this.tapOutput.push(`Before map: ${n}`)),
        map(n => n * 10),
        tap(n => this.tapOutput.push(`After map: ${n}`))
      )
      .subscribe();
  }

  setupSearchDemo(){
    this.searchControl.valueChanges
      .pipe(
        tap(val => this.debounceOutput = [`Typing: ${val}`]),
        debounceTime(500),
        distinctUntilChanged(),
        tap(val => this.debounceOutput.push(`Debounced: ${val}`)),
        switchMap(query => {
          if(!query){
            return ([]);
          }
          this.searching = true;
          return this.http
            .get<any []>(
              'http://jsonplaceholder.typicode.com/users'
            )
            .pipe(
              map(users => users.filter(u => 
                u.name.toLowerCase()
                  .includes((query || '').toLowerCase())
              )),
              catchError(() => of([]))
            );
        }),
        takeUntil(this.destroy)
      )
      .subscribe(result => {
        this.searching = false;
        this.searchResult = result;
      })
  }

  runCatchError() {
      this.catchErrorOutput = [];
      this.http
        .get('https://invalid-url-that-fails.com/api')
        .pipe(
          catchError(err => {
            this.catchErrorOutput.push(`❌ Error caught: ${err.message}`);
            return of({ fallback: 'Default data returned!' });
          })
        )
        .subscribe((data: any) => {
          this.catchErrorOutput.push(
            `✅ Got: ${data.fallback ?? JSON.stringify(data)}`
          );
        });
    }

  setupSubjectDemo() {
    this.subject
      .pipe(takeUntil(this.destroy))
      .subscribe(val => {
        this.subjectOutput.push(`Subscriber 1: ${val}`);
      });

    this.subject
      .pipe(takeUntil(this.destroy))
      .subscribe(val => {
        this.subjectOutput.push(`Subscriber 2: ${val}`);
      });
  }

  emitSubject() {
    const val = `Value at ${new Date().toLocaleTimeString()}`;
    this.subject.next(val);
  }

  setupBehaviorSubjectDemo() {
    this.behaviorSubject
      .pipe(takeUntil(this.destroy))
      .subscribe(val => {
        this.behaviorOutput.push(`Got: ${val}`);
      });
  }

  emitBehavior() {
    const val = `Updated at ${new Date().toLocaleTimeString()}`;
    this.behaviorSubject.next(val);
  }

  runCombineLatest() {
    this.combineLatestOutput = [];
    const obs1$ = of('A', 'B', 'C');
    const obs2$ = of(1, 2, 3);

    combineLatest([obs1$, obs2$])
      .subscribe(([letter, number]) => {
        this.combineLatestOutput.push(`${letter}${number}`);
      });
  }

  runForkJoin() {
    this.forkJoinOutput = ['⏳ Fetching...'];
    forkJoin({
      users: this.http.get(
        'https://jsonplaceholder.typicode.com/users/1'
      ),
      posts: this.http.get(
        'https://jsonplaceholder.typicode.com/posts/1'
      )
    }).subscribe({
      next: (data: any) => {
        this.forkJoinOutput = [
          `✅ User: ${data.users.name}`,
          `✅ Post: ${data.posts.title}`
        ];
      },
      error: () => {
        this.forkJoinOutput = ['❌ Failed!'];
      }
    });
  }

  setupIntervalDemo() {
    interval(1000)
      .pipe(
        take(5),
        takeUntil(this.destroy)
      )
      .subscribe(val => {
        this.intervalOutput.push(`Tick: ${val + 1}`);
      });
  }

  runTimer() {
    this.timerOutput = ['⏳ Waiting 2 seconds...'];
    timer(2000)
      .pipe(takeUntil(this.destroy))
      .subscribe(() => {
        this.timerOutput.push('✅ Timer fired after 2 seconds!');
      });
  }

  runDistinct() {
    this.distinctOutput = [];
    of('A', 'A', 'B', 'B', 'B', 'C', 'A')
      .pipe(
        distinctUntilChanged()
      )
      .subscribe(val => {
        this.distinctOutput.push(val);
      });
  }

  runConcatMap() {
    this.concatMapOutput = [];
    of(1, 2, 3)
      .pipe(
        concatMap(n =>
          of(`Task ${n} done!`).pipe(delay(500))
        )
      )
      .subscribe(val => {
        this.concatMapOutput.push(val);
      });
  }

  ngOnDestroy() {
    this.destroy.next();
    this.destroy.complete();
  }

}
