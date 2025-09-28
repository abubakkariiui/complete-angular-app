import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="not-found-container">
      <div class="not-found-content">
        <div class="error-code">404</div>
        <h1 class="error-title">Page Not Found</h1>
        <p class="error-description">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div class="error-actions">
          <a routerLink="/dashboard" class="home-button">
            🏠 Go to Dashboard
          </a>
          <button onclick="history.back()" class="back-button">
            ← Go Back
          </button>
        </div>
      </div>
      
      <div class="error-visual">
        <div class="floating-icons">
          <span class="icon icon-1">🚀</span>
          <span class="icon icon-2">⭐</span>
          <span class="icon icon-3">🛸</span>
          <span class="icon icon-4">🌙</span>
          <span class="icon icon-5">✨</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-container {
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      text-align: center;
      position: relative;
      overflow: hidden;
    }

    .not-found-content {
      z-index: 2;
      position: relative;
    }

    .error-code {
      font-size: 8rem;
      font-weight: 900;
      color: #007bff;
      margin: 0;
      line-height: 1;
      text-shadow: 0 0 30px rgba(0, 123, 255, 0.3);
      animation: glow 2s ease-in-out infinite alternate;
    }

    @keyframes glow {
      from { text-shadow: 0 0 30px rgba(0, 123, 255, 0.3); }
      to { text-shadow: 0 0 50px rgba(0, 123, 255, 0.6); }
    }

    .error-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #333;
      margin: 1rem 0;
    }

    .error-description {
      font-size: 1.2rem;
      color: #666;
      margin: 0 0 2rem 0;
      max-width: 500px;
    }

    .error-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .home-button,
    .back-button {
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s ease;
      border: none;
      cursor: pointer;
      font-size: 1rem;
    }

    .home-button {
      background: #007bff;
      color: white;
    }

    .home-button:hover {
      background: #0056b3;
      transform: translateY(-2px);
    }

    .back-button {
      background: #6c757d;
      color: white;
    }

    .back-button:hover {
      background: #545b62;
      transform: translateY(-2px);
    }

    .error-visual {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;
    }

    .floating-icons {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .icon {
      position: absolute;
      font-size: 2rem;
      opacity: 0.3;
      animation: float 6s ease-in-out infinite;
    }

    .icon-1 {
      top: 20%;
      left: 10%;
      animation-delay: 0s;
    }

    .icon-2 {
      top: 30%;
      right: 15%;
      animation-delay: 1s;
    }

    .icon-3 {
      bottom: 30%;
      left: 20%;
      animation-delay: 2s;
    }

    .icon-4 {
      bottom: 20%;
      right: 10%;
      animation-delay: 3s;
    }

    .icon-5 {
      top: 50%;
      left: 50%;
      animation-delay: 4s;
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0px) rotate(0deg);
      }
      50% {
        transform: translateY(-20px) rotate(180deg);
      }
    }

    /* Dark theme */
    :global(.dark-theme) .error-title {
      color: #e0e0e0;
    }

    :global(.dark-theme) .error-description {
      color: #b0b0b0;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .error-code {
        font-size: 6rem;
      }

      .error-title {
        font-size: 2rem;
      }

      .error-description {
        font-size: 1rem;
      }

      .error-actions {
        flex-direction: column;
        align-items: center;
      }

      .home-button,
      .back-button {
        width: 200px;
      }
    }
  `]
})
export class NotFoundComponent {}