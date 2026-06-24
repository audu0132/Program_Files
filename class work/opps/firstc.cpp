#include <stdio.h>
#include <conio.h>

void main() // Change return type to int
{
    int i, j;
    clrscr();
    for (i = 1; i <= 4; i++)
    {
        for (j = 1; j <= 4; j++) // Corrected variable name i to j
        {
            printf("%d", j);
        }
        printf("\n"); // Removed extra argument j
    }
    getch();
    return 0; // Added return statement
}

