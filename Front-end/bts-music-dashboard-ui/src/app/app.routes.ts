import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import path from 'path';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
      {
    path: '',
    component: Dashboard
  },
  {
    path: '**',
    redirectTo: ''
  }
];
