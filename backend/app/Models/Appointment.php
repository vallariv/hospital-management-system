<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    protected $fillable = [
        'pid', 'fname', 'lname', 'gender', 'email', 'contact', 'doctor', 'docFees', 'appdate', 'apptime', 'userStatus', 'doctorStatus'
    ];
}
