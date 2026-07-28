<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use Notifiable;

    protected $fillable = [
        'name', 'email', 'password', 'sabr_level', 'xp_points',
    ];

    public function moods()
    {
        return $this->hasMany(Mood::class);
    }

    public function journals()
    {
        return $this->hasMany(Journal::class);
    }
}
