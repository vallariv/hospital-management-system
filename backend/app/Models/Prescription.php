<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Prescription extends Model
{
    protected $fillable = [
        'doctor', 'pid', 'appointment_id', 'fname', 'lname', 'appdate', 'apptime', 'disease', 'allergy', 'prescription'
    ];
}
