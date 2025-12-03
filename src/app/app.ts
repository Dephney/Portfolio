import { Component, signal ,AfterViewInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './custom-components/footer/footer';
import { Header } from './custom-components/header/header';
import Typed from 'typed.js';

declare var Waypoint: any;
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Footer,Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit{
  protected readonly title = signal('portfolio');
   ngAfterViewInit(): void {
    const skillsAnimation = document.querySelectorAll('.skills-animation');
    skillsAnimation.forEach((item: any) => {
      new Waypoint({
        element: item,
        offset: '80%',
        handler: function(direction: any) {
          const progress = item.querySelectorAll('.progress .progress-bar');
          progress.forEach((el: any) => {
            el.style.width = el.getAttribute('aria-valuenow') + '%';
          });
        }
      });
    });

    const typedElement = document.querySelector('.typed');
    if (typedElement) {
      new Typed(typedElement, {
        strings: ["Front-end Developer", "UI/UX Designer", "Freelancer"],
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000,
        loop: true
      });
    }
  }
}

