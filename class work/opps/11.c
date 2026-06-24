#include <stdio.h>
#include <conio.h>

int main() // Change return type to int
{
    int i, j;

    for (i = 11; i <= 15; i++)
    {
        for (j = 1; j <= 5; j++) // Corrected variable name i to j
        {
            printf("%d",j);
        }
        printf("\n"); // Removed extra argument j
    }
    getch();
    return 0; // Added return statement
}

