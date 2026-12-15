<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // mācību tēmas (piem. "optika")
        Schema::create('temas', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('nosaukums');
            $table->string('ikona', 16);
            $table->string('apaksvirsraksts');
            $table->text('apraksts');
            $table->unsignedInteger('kartiba')->default(0);
            $table->timestamps();
        });

        // viens tēmas solis; maksas soļu saturu redz tikai premium lietotāji
        Schema::create('soli', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tema_id')->constrained('temas')->cascadeOnDelete();
            $table->unsignedInteger('numurs');
            $table->string('nosaukums');
            $table->json('saturs');
            $table->boolean('bezmaksas')->default(false);
            $table->timestamps();
            $table->unique(['tema_id', 'numurs']);
        });

        // lietotāja progress (tas pats JSON, ko lietotne glabā localStorage)
        Schema::create('progresi', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->json('dati');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('progresi');
        Schema::dropIfExists('soli');
        Schema::dropIfExists('temas');
    }
};
