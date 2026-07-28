<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MoodController;
use App\Http\Controllers\JournalController;
use App\Http\Controllers\CommunityController;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::apiResource('moods', MoodController::class);
    Route::apiResource('journals', JournalController::class);
    Route::get('/community/posts', [CommunityController::class, 'index']);
    Route::post('/community/vote', [CommunityController::class, 'vote']);
});
